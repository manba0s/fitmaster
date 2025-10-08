import Image from 'next/image';
import { cn } from '@/lib/utils';

const Logo = ({ className, ...props }: React.ComponentProps<typeof Image>) => (
  <div className={cn('relative w-10 h-10', className)}>
    <Image
      src="https://i.ibb.co/6r1FvD4/logo.png"
      alt="FitMaster Logo"
      fill
      className="object-contain"
      {...props}
    />
  </div>
);

export default Logo;
