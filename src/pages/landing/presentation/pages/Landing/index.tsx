import './styles.css';
import Footer from '../../components/Footer';
import Header from '../../components/Header';

type Props = {
  className?: string;
};

export default function landing({ className = '' }: Props) {
  return (
    <div className={`landing ${className}`}>
      <Header />
      <div className="header_landing__content"></div>
      landing
      <div style={{ height: '700px', background: 'red' }}>holalal</div>
      <Footer />
    </div>
  );
}
