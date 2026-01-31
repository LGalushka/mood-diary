type Mood = "😊" | '😐' | '😢';

interface MoodSelectorProps {
  selectedMood: Mood | '';
  onMoodSelect: (mood: Mood) => void;
}

function MoodSelector({selectedMood, onMoodSelect}: MoodSelectorProps) {
  return (
    <div
    style={{ display: 'flex', gap: '10px'}}>
      <button
      onClick={() => onMoodSelect('😊')}
      style={{ 
        backgroundColor: selectedMood === '😊' ? '#4CAF50' : '#f0f0f0',
        fontSize: '24px',
        padding: '10px 20px'
      }}
      >😊</button>

      <button
      onClick={() => onMoodSelect('😐')}
      style={{ 
        backgroundColor: selectedMood === '😐' ? '#4CAF50' : '#f0f0f0',
        fontSize: '24px',
        padding: '10px 20px'
      }}
      >😐</button>

      <button
      onClick={() => onMoodSelect('😢')}
      style={{ 
        backgroundColor: selectedMood === '😢' ? '#4CAF50' : '#f0f0f0',
        fontSize: '24px',
        padding: '10px 20px'
      }}
      >😢</button> 

    </div>
  )
}

export default MoodSelector;