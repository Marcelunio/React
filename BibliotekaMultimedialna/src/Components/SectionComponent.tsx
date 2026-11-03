import type { ArtModel } from "../Models/ArtModel";
import { useState } from "react";
import type { MovieModel } from "../Models/MovieModel";
import type { AlbumModel } from "../Models/AlbumModel";
import type { BookModel } from "../Models/BookModel";
interface SectionModel
{
  /**Tytuł sekcji */
  title:string;
  /**Zawartość danej sekcji pochodna ArtModel */
  contents:ArtModel[] | MovieModel[] | AlbumModel[] | BookModel[];
  /** Komponent odpowiedzialna za obsługę danych typu pochodnego od ArtModel */
  display_element: any;
}

export function Section({title,contents,display_element}:SectionModel)
{
    const [search_phrase,setSearchPhrase]=useState("");
    function handleOnChange(event: React.ChangeEvent<HTMLInputElement>)
    {
      console.log(event.target.value);
      setSearchPhrase(event.target.value)
    }
    function openClose()
    {
        setIsOpen(!isOpen) 
    }
    const [isOpen,setIsOpen]=useState(true);
    /** zawartość contents przefiltrowana przez search_phrase */ 
    const filtered =contents.filter((element)=>element.name.toLocaleLowerCase().includes(search_phrase.toLocaleLowerCase())|| search_phrase=="")
    return(<div>
          <h2   onClick={openClose}>{title}{(search_phrase!="") ? (<>-filtr </>):(<></>)}{search_phrase} {(isOpen) ? (<>⏷</>):(<>⏵</>)}</h2><input onChange={handleOnChange} type="text" className="form-control" placeholder="wyszukaj"/>
          <hr />
          {isOpen ?
           (<div className="row  row-cols-3">
            {(filtered.length>0) ? 
            filtered.map((element)=>{return(<>{display_element({...element})}</>)})
            :
            (<div className="alert alert-danger" role="alert">Brak filmów</div>)}</div>)
          :(<></>)}
          </div>)
}