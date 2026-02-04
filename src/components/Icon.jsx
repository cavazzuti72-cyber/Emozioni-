import * as LucideIcons from 'lucide-react';
export const Icon = ({ name, ...props }) => { const LucideIcon = LucideIcons[name]; return LucideIcon ? <LucideIcon {...props} /> : null; };
