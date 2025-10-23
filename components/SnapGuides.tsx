import { SnapGuide } from '@/lib/snapping-utils';

interface SnapGuidesProps {
  guides: SnapGuide[];
  stageWidth: number;
  stageHeight: number;
}

export function SnapGuides({ guides, stageWidth, stageHeight }: SnapGuidesProps) {
  return (
    <div className="absolute inset-0 pointer-events-none">
      {guides.map((guide, index) => {
        const isDashed = guide.type === 'center';

        if (guide.orientation === 'vertical') {
          return (
            <div
              key={`${guide.orientation}-${guide.position}-${index}`}
              className="absolute top-0 bottom-0"
              style={{
                left: `${guide.position}px`,
                width: '1px',
                background: guide.type === 'center' ? '#3b82f6' : '#ef4444',
                opacity: 0.7,
                ...(isDashed && {
                  backgroundImage: 'linear-gradient(to bottom, #3b82f6 50%, transparent 50%)',
                  backgroundSize: '1px 8px',
                }),
              }}
            />
          );
        } else {
          return (
            <div
              key={`${guide.orientation}-${guide.position}-${index}`}
              className="absolute left-0 right-0"
              style={{
                top: `${guide.position}px`,
                height: '1px',
                background: guide.type === 'center' ? '#3b82f6' : '#ef4444',
                opacity: 0.7,
                ...(isDashed && {
                  backgroundImage: 'linear-gradient(to right, #3b82f6 50%, transparent 50%)',
                  backgroundSize: '8px 1px',
                }),
              }}
            />
          );
        }
      })}
    </div>
  );
}
