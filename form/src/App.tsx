import { useState, type SyntheticEvent } from 'react'
import './App.css'

interface FormData
{
  CharacterName:string,
  Race:string,
  Class:string,
  Level:string,
  Opis:string,
  Public:boolean,
}


function CharacterForm({setFinalFormState}:any)
{
    const [FormData,setFormData]=useState<Partial<FormData>>({});

  function handleForm(event:SyntheticEvent)
  {
    event.stopPropagation();
    if(event.target instanceof HTMLInputElement && event.target.type=="checkbox")
    {
          const {name,checked}=event.target
    setFormData((prev:Partial<FormData>)=>{return {...prev,[name]: checked}})
      return;
  }
    const {name,value}=event.target as HTMLInputElement;
    setFormData((prev:Partial<FormData>)=>{return {...prev,[name]: value}})
  }
  function validate(rules:any)
  {
        let errors: Partial<Record<keyof FormData,string>>={};
        validation_table.forEach(validation => {
          if(validation.function(FormData[validation.name]))
          {
            errors[validation.name]
          }
        });
  }
  function onSubmit(e:SyntheticEvent)
  {
    e.preventDefault();
    validate(1);
    setFinalFormState(FormData);
  }

  return (
    <form onSubmit={onSubmit}>
       <label htmlFor='Nazwa'>Imię postaci</label><input type='text' id="Nazwa" name="CharacterName" value={FormData.CharacterName} onChange={(e)=>handleForm(e)} />
       <label htmlFor='Rasa'>Rasa</label>
       <select id='Rasa' name='Race' onChange={(e)=>handleForm(e)} value={FormData.Race}>
        <option value="Człowiek">Człowiek</option>
        <option value="Elf">Elf</option>
        <option value="Krasnolud">Krasnolud</option>
        <option value="Ork">Ork</option>
       </select>
       <label htmlFor='class'>Klasa</label>
       <select id='class' name='Class' onChange={(e)=>handleForm(e)} value={FormData.Class}>
        <option value="Wojownik">Wojownik</option>
        <option value="Mag">Mag</option>
        <option value="Łucznik">Łucznik</option>
       </select>
       <label htmlFor='poziom'>poziom</label><input type='number' id="poziom" name="Level" onChange={(e)=>handleForm(e)}  value={FormData.Level}/>
       <label htmlFor='opis'>Opis</label><textarea id="opis" onChange={(e)=>handleForm(e)} value={FormData.Opis}/>
       <label htmlFor='public'>postac_publiczna</label><input type='checkbox' id="public" name="Public"  onChange={(e)=>handleForm(e)} checked={FormData.Public}/>
        <button type='submit'/>
    </form>
  )
}

function CharacterCard()
{
  return (<></>)
}

function App() {
  const [FormData,setFormData]=useState<Partial<FormData>>({});

  return (
   <>
   <CharacterForm />
   <CharacterCard />
   </>
  )
}

export default App
