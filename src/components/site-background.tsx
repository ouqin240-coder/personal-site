import Silk from './react-bits/silk'

// 全站固定背景：Silk 流动纹理，置于所有内容之下、随页面固定不滚动。
export function SiteBackground() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10">
      <Silk speed={12.5} scale={1} noiseIntensity={0.4} rotation={0.1} color="#4a5896" />
    </div>
  )
}
