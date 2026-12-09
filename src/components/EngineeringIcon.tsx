export type EngineeringIconName =
  | 'cube-3d-sphere'
  | 'building-bridge'
  | 'building-skyscraper'
  | 'chart-dots-2'
  | 'ruler-measure-2'
  | 'grid-4x4'
  | 'arrows-exchange'
  | 'wall'
  | 'schema'
  | 'box-model-2';

export function EngineeringIcon({ name, size = 24 }: { name: EngineeringIconName; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <use href={import.meta.env.BASE_URL + 'assets/icons/tabler/engineering.svg#' + name} />
    </svg>
  );
}
