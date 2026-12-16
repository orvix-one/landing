'use client';

/**
 * Interactive plan picker: one button per plan (main plans large, small plans apart), and a work
 * week that fills with developer-focus and meeting blocks so the plan reads at a glance.
 */

import './styles.css';

import { type CSSProperties, useId, useState } from 'react';
import clsx from 'clsx';
import { type MeetingKind, monthlyHours, PLANS, type Plan, whatsappUrl } from '@/content/site';
import { ButtonLink } from '@/shared/components/ui/Button';
import { Icon } from '@/shared/components/ui/Icon';

type CellKind = 'focus' | 'off' | MeetingKind;

const ROWS = 8;
const DAYS = PLANS.days.length;
const PLAN_LIST: readonly Plan[] = PLANS.items;
const MAIN = PLAN_LIST.filter((plan) => !plan.small);
const SMALL = PLAN_LIST.filter((plan) => plan.small);

const cellKind = (plan: Plan, day: number, row: number): CellKind => {
  if (row >= plan.hours / DAYS) return 'off';
  if (row === 0 && plan.meetings.days.includes(day)) return plan.meetings.kind;
  return 'focus';
};

export function HourSelector() {
  const name = useId();
  const [selectedId, setSelectedId] = useState<string>(PLANS.defaultId);
  const plan = PLAN_LIST.find((item) => item.id === selectedId) ?? MAIN[0];
  const meetingsLabel = `${PLANS.recommend} ${plan.meetings.label}`;

  const option = (item: Plan) => (
    <label
      key={item.id}
      className={clsx('hour-selector__option', { 'is-small': item.small })}
      style={{ '--scale': item.scale } as CSSProperties}
    >
      <input
        type="radio"
        name={name}
        value={item.id}
        checked={item.id === plan.id}
        onChange={() => setSelectedId(item.id)}
        className="visually-hidden"
      />
      {item.tag && <span className="hour-selector__tag">{item.tag}</span>}
      <span className="hour-selector__option-name">{item.name}</span>
      <span className="hour-selector__option-hours">
        {item.hours}
        <small> {PLANS.perWeek}</small>
      </span>
    </label>
  );

  return (
    <div className="hour-selector">
      <fieldset className="hour-selector__picker">
        <legend className="visually-hidden">{PLANS.selectorLabel}</legend>
        <div className="hour-selector__group is-main">
          <div className="hour-selector__row">{MAIN.map(option)}</div>
          <p className="hour-selector__group-label">{PLANS.groups.main}</p>
        </div>
        <div className="hour-selector__group is-small">
          <div className="hour-selector__row">{SMALL.map(option)}</div>
          <p className="hour-selector__group-label">{PLANS.groups.small}</p>
        </div>
      </fieldset>

      <div className="hour-selector__body">
        <div className="hour-selector__calendar">
          <p className="hour-selector__caption">{PLANS.weekLabel}</p>
          <ul className="hour-selector__legend">
            <li>
              <span className="hour-selector__swatch is-focus" aria-hidden="true" />
              {PLANS.legend.focus}
            </li>
            <li>
              <span className="hour-selector__swatch is-hour" aria-hidden="true" />
              {PLANS.legend.meetings}
            </li>
          </ul>
          <div
            className="hour-selector__week"
            role="img"
            aria-label={`${plan.name}: ${plan.hours} ${PLANS.perWeekLong}, ${plan.meetings.label}`}
          >
            {PLANS.days.map((day) => (
              <span key={day} className="hour-selector__day" aria-hidden="true">
                {day}
              </span>
            ))}
            {Array.from({ length: ROWS }, (_, row) =>
              PLANS.days.map((day, column) => {
                const kind = cellKind(plan, column, row);
                return (
                  <span
                    key={`${day}-${row}`}
                    className={`hour-selector__cell is-${kind}`}
                    style={{ '--i': row * DAYS + column } as CSSProperties}
                    title={kind.startsWith('biweekly') ? PLANS.biweekly : undefined}
                  />
                );
              })
            )}
          </div>
        </div>

        <div className="hour-selector__detail" aria-live="polite">
          <p className="hour-selector__name">{plan.name}</p>
          <p className="hour-selector__tagline">{plan.tagline}</p>
          <p className="hour-selector__hours">
            {plan.hours} {PLANS.perWeekLong} · ≈ {monthlyHours(plan)} {PLANS.perMonthLong}
          </p>
          <p className="hour-selector__meetings">{meetingsLabel}</p>
          <p className="hour-selector__label">{PLANS.idealFor}</p>
          <ul className="hour-selector__ideal">
            {plan.idealFor.map((point) => (
              <li key={point}>
                <Icon name="check" size={18} className="hour-selector__check" />
                {point}
              </li>
            ))}
          </ul>
          <div className="hour-selector__cta">
            <ButtonLink
              href={whatsappUrl(PLANS.whatsappMessage(plan))}
              external
              variant="secondary"
              block
            >
              {PLANS.cta} · {plan.name}
            </ButtonLink>
          </div>
        </div>
      </div>
    </div>
  );
}
