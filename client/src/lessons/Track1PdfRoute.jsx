import track1PdfContent from './track1PdfContent.json'
import Track1PdfView from './Track1PdfView.jsx'

export default function Track1PdfRoute({ item }) {
  const content = track1PdfContent[item.id]

  if (!content) {
    throw new Error(`Missing native content for curriculum item ${item.id}`)
  }

  return (
    <Track1PdfView
      content={content}
      contentId={item.id}
      key={item.id}
      selectedItemTitle={item.title}
    />
  )
}
