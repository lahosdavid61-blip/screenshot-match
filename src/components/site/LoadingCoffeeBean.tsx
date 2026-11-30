// Optional decorative detail. Remove this component's import and invocation
// from LoadingScreen.tsx to disable the bean without touching loading behavior.
export function LoadingCoffeeBean() {
  return (
    <span className="dot-loading-bean" aria-hidden="true">
      <img
        src="/beans/bean-1.png"
        alt=""
        className="dot-loading-bean-photo dot-bean-photo"
        decoding="async"
        draggable={false}
      />
    </span>
  );
}
