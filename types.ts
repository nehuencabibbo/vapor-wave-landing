export interface ScrollState {
  offset: number;
  progress: number;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface FeatureProps {
  title: string;
  description: string;
  icon: React.ReactNode;
}
