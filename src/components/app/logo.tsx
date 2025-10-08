import Image from 'next/image';
import { cn } from '@/lib/utils';

const Logo = ({ className, ...props }: React.ComponentProps<typeof Image>) => (
  <div className={cn('relative w-10 h-10', className)}>
    <Image
      src="https://i.ibb.co/G4F7fbyk/Captura-de-tela-2025-10-08-081844.png"
      alt="FitMaster Logo"
      fill
      className="object-contain"
      {...props}
    />
  </div>
);

export default Logo;
