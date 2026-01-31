interface AddButtonProps{
  onClick: () => void;
  disabled?: boolean;
}

function AddButton({onClick, disabled}: AddButtonProps){
  return (
    <button
    onClick={onClick}
    disabled={disabled}
    style={{
      marginTop: '10px',
      padding: '10px 20px',
      fontSize: '16px',
      backgroundColor: disabled ? '#ccc' : '#2196F3',
      color: 'white',
      border: 'none',
      borderRadius: '5px',
      cursor: disabled ? 'not-allowed' : 'pointer'
    }}
    >Добавить запись</button>
  )
}

export default AddButton;