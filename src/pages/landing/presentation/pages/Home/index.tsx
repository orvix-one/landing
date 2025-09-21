import './styles.css';
import LandingLayout from '@/layouts/Landing';

type Props = {
  className?: string;
};

export default function LandingHome({ className = '' }: Props) {
  return <LandingLayout>hola</LandingLayout>;
}
