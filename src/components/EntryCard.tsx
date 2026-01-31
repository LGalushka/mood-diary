type Mood = "😊" | '😐' | '😢';

interface EntryCardProps  {
  name: string,
  mood: Mood,
  timestamp: string,
  onRemove: () => void
}

function EntryCard({name, mood, timestamp, onRemove} : EntryCardProps) {
  return (
    <li
    style={{
      padding: '10px',
      marginBottom: '10px',
      border: '1px solid #ddd',
      borderRadius: '5px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    }}>
      <span>{name} - {mood} - {timestamp}</span>
      <button
      onClick={onRemove}
      style={{
        cursor: 'pointer',
        backgroundColor: '#f44336',
        color: 'white',
        border: 'none',
        borderRadius: '5px',
        padding: '5px 10px'
      }}
      >X</button>
    </li>
  )
}

export default EntryCard;