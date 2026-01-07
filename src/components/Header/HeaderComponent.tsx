interface HeaderInterface {
  headertext: string;
}

export function HeaderComponent({ headertext }: HeaderInterface) {
  function handleClick() {
    alert("Du vidste headeren!");
  }

  return (
    <header className={`py-2 border-2 my-2 font-bold`} onClick={handleClick}>
      {headertext}
    </header>
  );
}
