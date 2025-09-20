import './styles.css';
import Footer from '../../components/Footer';
import Header from '../../components/Header';

type Props = {
  className?: string;
};

export default function landing({ className = '' }: Props) {
  return (
    <div className={` ${className}`}>
      <Header />
      landing
      <Footer />
    </div>
  );
}
