import AIMockup from './AIMockup';
import MobileMockup from './MobileMockup';
import Scene3D from './Scene3D';
import SoftwareMockup from './SoftwareMockup';

interface ServiceMockupProps {
  serviceId: string;
}

export default function ServiceMockup({ serviceId }: ServiceMockupProps) {
  const getMockupConfig = () => {
    switch (serviceId) {
      case 'software':
        return {
          component: <SoftwareMockup />,
          spherePositions: 'left' as const,
          cactusPosition: 'right' as const,
        };
      case 'mobile':
        return {
          component: <MobileMockup />,
          spherePositions: 'left' as const,
          cactusPosition: 'right' as const,
        };
      case 'ai':
        return {
          component: <AIMockup />,
          spherePositions: 'right' as const,
          cactusPosition: 'left' as const,
        };
      default:
        return {
          component: <div>Service not found</div>,
          spherePositions: 'center' as const,
          cactusPosition: 'right' as const,
        };
    }
  };

  const { component, spherePositions, cactusPosition } = getMockupConfig();

  return (
    <Scene3D spherePositions={spherePositions} cactusPosition={cactusPosition}>
      {component}
    </Scene3D>
  );
}
