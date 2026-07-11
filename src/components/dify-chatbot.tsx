'use client'

export function DifyChatbot() {
  return (
    <>
      <script
        dangerouslySetInnerHTML={{
          __html:
            'window.difyChatbotConfig={token:"SRfNs5g8znfCAerE",inputs:{},systemVariables:{},userVariables:{}}',
        }}
      />
      <script
        src="https://udify.app/embed.min.js"
        id="SRfNs5g8znfCAerE"
        defer
      />
    </>
  )
}