import { mediaAssets, type MediaAssetKey } from '../../assets';

interface MediaFrameProps {
  assetKey: MediaAssetKey;
  aspectClass?: string;
  imgClassName?: string;
  className?: string;
  hoverZoom?: boolean;
  priority?: boolean;
  objectPosition?: string;
}

/**
 * Reusable responsive media wrapper connected to the centralized asset registry.
 * Preserves aspect ratio, supports clean hover transitions, and makes asset replacement trivial.
 */
export function MediaFrame({
  assetKey,
  aspectClass = 'aspect-[4/3]',
  imgClassName = '',
  className = '',
  hoverZoom = false,
  priority = false,
  objectPosition = 'object-center',
}: MediaFrameProps) {
  const asset = mediaAssets[assetKey];

  return (
    <div className={`relative overflow-hidden bg-[#1E1E27] ${aspectClass} ${className}`}>
      <img
        src={asset.src}
        alt={asset.alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        data-asset-key={assetKey}
        data-temporary-asset={asset.isTemporary ? 'true' : undefined}
        className={[
          'h-full w-full object-cover',
          objectPosition,
          hoverZoom
            ? 'transition-transform duration-700 ease-out group-hover:scale-105'
            : '',
          imgClassName,
        ]
          .filter(Boolean)
          .join(' ')}
      />
    </div>
  );
}
