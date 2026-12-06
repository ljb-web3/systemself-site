export function BrandText({ text }: { text: string }) {
  return <>{text.split('SYSTEM SELF').map((part, index) => <span key={index}>{index > 0 && <>SYSTEM <em>SELF</em></>}{part}</span>)}</>
}
