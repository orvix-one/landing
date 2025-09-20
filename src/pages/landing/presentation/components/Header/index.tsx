import './styles.css';

type Props = {
  className?: string;
};

export default function Header({ className = '' }: Props) {
  return (
    <div className={`header_landing ${className}`}>
        Header
    </div>
  );
}
