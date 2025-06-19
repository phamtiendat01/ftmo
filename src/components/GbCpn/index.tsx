import React, { Suspense } from 'react';

interface DynamicComponentProps {
  option: any;
  onChange: (e: any) => void;
}

const componentCache: Record<string, React.LazyExoticComponent<React.FC<DynamicComponentProps>>> = {};

const loadComponent = (componentName: string) => {
  if (!componentCache[componentName]) {
    componentCache[componentName] = React.lazy(() =>
      import(`components/GbCpn/${componentName}`) as Promise<{ default: React.FC<DynamicComponentProps> }>
    );
  }
  return componentCache[componentName];
};

// const clearComponentCache = (componentName?: string) => {
//   if (componentName) {
//     delete componentCache[componentName];
//   } else {
//     Object.keys(componentCache).forEach((key) => delete componentCache[key]);
//   }
// };

const DynamicComponent = ({
  option = {},
  componentName = '',
  onChange = () => {},
}: {
  option: any;
  componentName: string;
  onChange: (e: any) => void;
}) => {
  const LazyComponent = loadComponent(componentName);

  return (
    <Suspense fallback={<div>Loading {componentName}...</div>}>
      <LazyComponent option={option} onChange={onChange} />
    </Suspense>
  );
};

const App = ({
  option = {},
  type = '',
  onChange = () => {},
}: {
  option: any;
  type: string;
  onChange: (e: any) => void;
}) => {
  return (
    <>
      <DynamicComponent componentName={type} option={option} onChange={onChange} />
    </>
  );
};

export default App;
