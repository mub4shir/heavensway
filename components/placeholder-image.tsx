import Image from 'next/image';

interface PlaceholderImageProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
  fill?: boolean;
}

export function PlaceholderImage({
  src,
  alt,
  width,
  height,
  className,
  fill
}: PlaceholderImageProps) {

  const isPlaceholder =
    src.startsWith('/images/') && !src.includes('placeholder');

  const placeholderStyle = {
    background:
      'linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #111827 100%)',
  };

  const overlayStyle = {
    background:
      'radial-gradient(circle at 20% 30%, rgba(198,168,90,0.15), transparent 40%)',
  };

  const Content = (
    <div
      className={`relative flex items-center justify-center text-center ${className}`}
      style={placeholderStyle}
    >
      <div
        className="absolute inset-0 opacity-60"
        style={overlayStyle}
      />
      <span className="relative text-sm tracking-wide text-amber-300 font-medium">
        {alt}
      </span>
    </div>
  );

  if (isPlaceholder) {
    if (fill) {
      return (
        <div className="absolute inset-0">
          {Content}
        </div>
      );
    }

    return (
      <div
        style={{
          width: width || 300,
          height: height || 200,
        }}
      >
        {Content}
      </div>
    );
  }

  if (fill) {
    return <Image src={src} alt={alt} fill className={className} />;
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={width || 300}
      height={height || 200}
      className={className}
    />
  );
}