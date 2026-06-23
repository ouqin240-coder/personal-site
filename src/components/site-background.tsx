import Silk from './react-bits/silk'

// 全站固定背景：Silk 流动纹理，置于所有内容之下、随页面固定不滚动。
export function SiteBackground() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10">
      <Silk speed={9.2} scale={0.6} noiseIntensity={0.2} rotation={6.14} color="#5a6aae" />
    </div>
  )
}
