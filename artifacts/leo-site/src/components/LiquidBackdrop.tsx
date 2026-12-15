// 首屏液体背景通过 SVG 黏合滤镜融合多个独立移动的团块。
export default function LiquidBackdrop() {
  // 装饰层不进入读屏顺序，也不拦截文字和按钮操作。
  return (
    <div className="liquid-backdrop" aria-hidden="true">
      <svg className="liquid-filter" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <filter id="liquid-goo">
            <feGaussianBlur in="SourceGraphic" stdDeviation="18" result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 28 -12"
              result="goo"
            />
            <feBlend in="SourceGraphic" in2="goo" />
          </filter>
        </defs>
      </svg>
      <div className="liquid-mask">
        <div className="liquid-field">
          <span className="liquid-blob liquid-blob-one" />
          <span className="liquid-blob liquid-blob-two" />
          <span className="liquid-blob liquid-blob-three" />
          <span className="liquid-blob liquid-blob-four" />
          <span className="liquid-blob liquid-blob-five" />
        </div>
      </div>
    </div>
  );
}
