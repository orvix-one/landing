interface Scene3DProps {
  children: React.ReactNode;
  spherePositions?: 'left' | 'right' | 'center';
  cactusPosition?: 'left' | 'right';
}

export default function Scene3D({
  children,
  spherePositions = 'left',
  cactusPosition = 'right',
}: Scene3DProps) {
  const getSphereClasses = (index: number) => {
    const baseClass = `scene3d__sphere scene3d__sphere--${index}`;
    return `${baseClass} scene3d__sphere--${spherePositions}`;
  };

  return (
    <div className="scene3d">
      <div className="scene3d__container">
        <div className={getSphereClasses(1)} />
        <div className={getSphereClasses(2)} />
        <div className={getSphereClasses(3)} />
        <div className={`scene3d__cactus scene3d__cactus--${cactusPosition}`} />

        <div className="scene3d__content">{children}</div>
      </div>
    </div>
  );
}
