import './styles.css';
import { AI } from '@/content/site';
import { Icon } from '@/shared/components/ui/Icon';
import { SectionHeader } from '@/shared/components/ui/SectionHeader';

export function AiTech() {
  return (
    <section id="ia" className="section ai-tech" aria-labelledby="ia-title">
      <div className="container">
        <SectionHeader id="ia-title" title={AI.title} subtitle={AI.subtitle} />
        <div className="ai-tech__layout">
          <ul className="ai-tech__points">
            {AI.points.map((point) => (
              <li key={point} className="ai-tech__point">
                <Icon name="check" size={20} className="ai-tech__check" />
                {point}
              </li>
            ))}
          </ul>
          <figure className="ai-tech__chat">
            <figcaption className="ai-tech__chat-label">{AI.chat.label}</figcaption>
            {AI.chat.messages.map((message) => (
              <p key={message.author} className={`ai-tech__msg ai-tech__msg--${message.role}`}>
                <small>{message.author}</small>
                {message.text}
              </p>
            ))}
            <p className="ai-tech__msg ai-tech__msg--ok">✓ {AI.chat.result}</p>
          </figure>
        </div>
      </div>
    </section>
  );
}
