'use client'

export function DifyChatbot() {
  return (
    <>
      <script
        dangerouslySetInnerHTML={{
          __html: `
window.difyChatbotConfig = {
  token: 'SRfNs5g8znfCAerE',
  inputs: {},
  systemVariables: {},
  userVariables: {},
};
          `.trim(),
        }}
      />
      <script
        src="https://udify.app/embed.min.js"
        id="SRfNs5g8znfCAerE"
        defer
      />
      <style>{`
        #dify-chatbot-bubble-button {
          background-color: #1C64F2 !important;
        }
        #dify-chatbot-bubble-window {
          width: 24rem !important;
          height: 40rem !important;
        }
      `}</style>
    </>
  )
}
