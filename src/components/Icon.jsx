import * as Icons from 'lucide-react';

export default function Icon({ name, className = '', size = 20, strokeWidth = 1.75 }) {
  const Cmp = Icons[name];
  if (!Cmp) return null;
  return <Cmp className={className} size={size} strokeWidth={strokeWidth} />;
}
