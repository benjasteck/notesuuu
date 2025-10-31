export function useDateFormatter() {
  //send in the date and spew out in a format we want like firestore date has seconds and shit we dont want that
  const formatDate = (timestamp) => {
    if (!timestamp) return ''
    const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp)
    return date.toLocaleDateString()
  }

  return { formatDate }
}
