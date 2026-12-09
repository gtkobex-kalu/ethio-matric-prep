import track1PdfContent from './track1PdfContent.json'
import track2PdfContent from './track2PdfContent.json'
import Track1PdfView from './Track1PdfView.jsx'

const ALL_PDF_CONTENT = {
  ...track1PdfContent,
  ...track2PdfContent,
}

export default function Track1PdfRoute({ item }) {
  const content = ALL_PDF_CONTENT[item.id]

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
