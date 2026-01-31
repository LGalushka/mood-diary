interface NameInputProps {
  name: string;
  setName: (name: string) => void;
  onEnter: () => void;
}

function NameInput({ name, setName, onEnter}: NameInputProps) {
  return (
    <input 
    type="text"
    placeholder='Ваше имя'
    value={name}
    onChange={(e) => setName(e.target.value)}
    onKeyDown={(e) => {
      if(e.key === 'Enter'){
        e.preventDefault();
        onEnter();
      }
    }}
    style={{
      padding: '10px',
      border: 'none',
      borderRadius: '12px',
      fontSize: '16px'
    }}
    />
  )
}

export default NameInput;