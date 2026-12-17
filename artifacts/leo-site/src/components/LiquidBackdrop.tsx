import { useEffect, useRef } from 'react';

// 底部立体装饰和 LEO 水印仅响应鼠标位置，不再自动漂浮整屏团块。
export default function LiquidBackdrop() {
  // 直接更新 CSS 变量，避免鼠标移动触发 React 重渲染。
  const backdropRef = useRef<HTMLDivElement>(null);

  // 监听首屏区域的指针位置，并在减少动态效果时保持静态。
  useEffect(() => {
    // 保存当前装饰节点，统一事件绑定和清理。
    const node = backdropRef.current;
    // 节点不存在时无需绑定事件。
    if (!node) return;
    // 尊重系统的减少动态效果偏好。
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    // 减少动态效果时不启用鼠标跟随。
    if (reducedMotion.matches) return;

    // 根据指针位置计算立体位移和 LEO 横向拉伸幅度。
    const handlePointerMove = (event: PointerEvent) => {
      // 将横坐标归一化为 -1 到 1。
      const x = (event.clientX / window.innerWidth - 0.5) * 2;
      // 将纵坐标归一化为 -1 到 1。
      const y = (event.clientY / window.innerHeight - 0.5) * 2;
      // 控制底部凸起的水平跟随范围。
      node.style.setProperty('--pointer-x', `${x * 32}px`);
      // 控制底部凸起的垂直跟随范围。
      node.style.setProperty('--pointer-y', `${y * 16}px`);
      // 控制 LEO 的轻微横向拉扯。
      node.style.setProperty('--leo-stretch', `${1 + Math.abs(x) * 0.1}`);
      // 控制 LEO 的轻微倾斜。
      node.style.setProperty('--leo-skew', `${x * -2}deg`);
    };

    // 指针离开窗口后平滑回到初始形态。
    const resetPointer = () => {
      node.style.setProperty('--pointer-x', '0px');
      node.style.setProperty('--pointer-y', '0px');
      node.style.setProperty('--leo-stretch', '1');
      node.style.setProperty('--leo-skew', '0deg');
    };

    // 仅在鼠标设备上启用跟随，触摸设备保持静态。
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    // 窗口失焦时恢复默认位置。
    document.documentElement.addEventListener('mouseleave', resetPointer);
    // 组件卸载时移除所有监听。
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      document.documentElement.removeEventListener('mouseleave', resetPointer);
    };
  }, []);

  // 装饰层不参与读屏，也不会阻挡正文和按钮。
  return (
    <div ref={backdropRef} className="liquid-backdrop" aria-hidden="true">
      <span className="leo-watermark">LEO</span>
      <div className="liquid-bottom">
        <span className="liquid-ridge liquid-ridge-back" />
        <span className="liquid-ridge liquid-ridge-middle" />
        <span className="liquid-ridge liquid-ridge-front" />
      </div>
    </div>
  );
}
