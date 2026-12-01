import 'bootstrap/dist/css/bootstrap.min.css'
import './App.css'
import { useState, type SyntheticEvent } from 'react';

const initialGuests = [
  {
    id: 1,
    name: "Anna Kowalska",
    email: "anna@example.com",
    phone: "+48501123456",
    ticketType: "standard",
  },
  {
    id: 2,
    name: "Jan Nowak",
    email: "jan@example.com",
    phone: "+48602123456",
    ticketType: "vip",
  },
  {
    id: 3,
    name: "Maria Wiśniewska",
    email: "maria@example.com",
    phone: "+48603123456",
    ticketType: "student",
  },
];
interface guestProps
{
  id:number,
  name:string,
  email:string,
  phone:string,
  ticketType:string
}
interface formProps
{
  setGuests:any,
  count:number
}

function Form({setGuests,count}:formProps)
{
  const [formdata,setFormData]=useState({
    name:"",
    email:"",
    phone:"",
    ticketType:""
  });
  let errors="";

  function HandleFormChange(event:SyntheticEvent)
  {
    const {name,value}=event.target as HTMLInputElement;
    setFormData((prev)=>{return {...prev,[name]: value}})

  }


  function validate()
  {
    const errors ={email:"",name:"",phone:"",ticketType:""}

  }

  return (  
    <div className="col-lg-4">
      <section className="card shadow-sm p-4">
        <h2 className="h5 fw-bold mb-3">
          Dodaj uczestnika
        </h2>

        <form>

          <div className="mb-3">
            <label htmlFor='name' className="form-label">
              Imię i nazwisko
            </label>
            <input
            id="name"
              type="text"
              className="form-control is-invalid"
              placeholder="Jan Kowalski"
              name="name"
              value={formdata.name}
              onChange={(e)=>{HandleFormChange(e)}}
              
            />
            <label htmlFor='email' className="form-label">
              email
            </label>
            <input
            id="name"
              type="text"
              className="form-control is-invalid"
              placeholder="JanKowalski@gmail.com"
              name="email"
              value={formdata.email}
              onChange={(e)=>{HandleFormChange(e)}}
              
            />
            <label htmlFor='phoneNo' className="form-label">
              Phone Number
            </label>
            <input
              id="phoneNo"
              type="text"
              className="form-control is-invalid"
              placeholder="Jan Kowalski"
              name="phone"
              value={formdata.phone}
              onChange={(e)=>{HandleFormChange(e)}}
              
            />
            <label htmlFor="ticketType" className="form-label">
              Rodzaj biletu
            </label>
            <select id="ticketType" name="ticketType" onChange={(e)=>{HandleFormChange(e)}} value={formdata.ticketType}>
              <option value="standard" selected>standard</option>
              <option value="student">Student</option>
              <option value="vip">VIP</option>
              <option value="premium">Premium</option>
              <option value="speaker">Speaker</option>
            </select>
            <div className="invalid-feedback">
              {errors}
            </div>
          </div>

          <button
            type="submit"
            onClick={(e)=>{e.preventDefault();
                setFormData((prev)=>{return {...prev,phone:("+48"+prev.phone)}})
                if(count<10){setGuests((prev:any)=>{return [...prev,formdata]})}
                else
                {console.log("za dużo gości")}
                
                setFormData({
                  name:"",
                  email:"",
                  phone:"",
                  ticketType:""
                }
                )

            }}
            className="btn btn-primary w-100"
          >
            Dodaj uczestnika
          </button>
        </form>
      </section>
    </div>
          )
}






function GuestItem({id,name,email,phone,ticketType,update}:guestProps & {update:any})
{
  return(
    <article className="list-group-item px-0 py-3">
          
                  <div className="d-flex align-items-center gap-3">

                    <div className="guest-avatar">
                      {name.split(" ").map((x:string)=>{return x[0]})}
                    </div>

                    <div className="flex-grow-1">
                      <div className="fw-semibold">
                        {name}
                      </div>
                      <div className="small text-secondary">
                        {email}
                      </div>
                      <div className="small text-secondary">
                        {phone}
                      </div>
                    </div>

                    <div className="text-end">
                      <span className={"badge "+(ticketType=="vip") ? "bg-warning text-dark" : (ticketType=="student") ? "bg-success":"bg-primary"}>
                        {ticketType}
                      </span>
                      <div className="mt-2">
                        <button
                        onClick={(e)=>{update(id)}}
                          className="btn btn-sm btn-outline-danger"
                          type="button"
                        >
                          Usuń
                        </button>
                      </div>
                    </div>

                  </div>

                </article>
  )
}






function App() {

  const [guestList,setGuestList]=useState(initialGuests);
  
  function deleteGuest(id:number)
  {
    setGuestList((prev)=>{let copy=[...prev]; copy.map((elem)=>
                        {
                          if(elem.id==id)
                          {
                            return
                          }
                          return elem
                        })
                      return copy}
                      )
  }

  return (
    <>
      {/* <!-- NAVBAR --> */}
      <nav className="navbar navbar-dark bg-dark mb-4">
        <div className="container">
          <span className="navbar-brand fw-bold">
            Event Guest Manager
          </span>
          <span id="authorName" className="text-white-50">
            Zielinśki Marcel
          </span>
        </div>
      </nav>

      <main className="container pb-5">
        {/* <!-- HEADER --> */}
        <div className="mb-4">
          <h1 className="h3 fw-bold">Zarządzanie uczestnikami</h1>
          <p className="text-secondary">
            Zarządzaj listą gości i rejestruj nowych uczestników wydarzenia.
          </p>
        </div>


        {/* <!-- STATISTICS --> */}
        <div className="row g-3 mb-4">
          <div className="col-md-4">
            <div className="card shadow-sm p-3">
              <div className="text-secondary small">
                Zarejestrowani uczestnicy
              </div>
              <div className="display-6 fw-bold">
                {guestList.length} <span className="fs-6 text-secondary">/ 10</span>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow-sm p-3">
              <div className="text-secondary small">
                Wolne miejsca
              </div>
              <div className="display-6 fw-bold text-success">
                {10-guestList.length}
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow-sm p-3">
              <div className="text-secondary small">
                Dostępność wydarzenia
              </div>
              <div className="mt-2">
                <span className="badge bg-success fs-6">
                  {(guestList.length<10) ? "Rejestracja otwarta" : "Przepraszamy, wszystkie miejsca zostały już zajęte!"}
                </span>
              </div>
            </div>
          </div>
        </div>

        {(guestList.length<10)? (<Form setGuests={setGuestList} count={guestList.length}></Form>):(<></>)}
        <div className="row g-4">
       


          {/* <!-- GUEST LIST --> */}
          <div className="col-lg-8">

            <section className="card shadow-sm p-4">

              <div className="d-flex justify-content-between
                            align-items-center mb-3">

                <h2 className="h5 fw-bold mb-0">
                  Lista uczestników
                </h2>

                <span className="badge bg-primary">
                  {guestList.length} uczestników
                </span>

              </div>


              {/* <!-- SEARCH AND FILTER --> */}
              {/* <div className="row g-2 mb-4">

                <div className="col-md-7">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Szukaj uczestnika..."
                  />
                </div>

                <div className="col-md-5">
                  <select className="form-select">
                    <option>Wszystkie bilety</option>
                    <option>Standard</option>
                    <option>Student</option>
                    <option>VIP</option>
                    <option>Premium</option>
                    <option>Speaker</option>
                  </select>
                </div>

              </div> */}


              {/* <!-- GUEST ITEMS --> */}
              <div className="list-group list-group-flush">
                  {guestList.map((guest)=>{return(<GuestItem update={deleteGuest} {...guest} key={guest.id}></GuestItem> )})}
              </div>


              {/* <!-- EMPTY STATE --> */}
              <div className="text-center text-secondary py-4 d-none">
                Brak uczestników spełniających kryteria wyszukiwania.
              </div>

            </section>

          </div>

        </div>


        {/* <!-- FOOTER --> */}
        <footer className="text-center text-secondary small mt-5">
          Event Guest Manager &copy; 2026
        </footer>

      </main>
    </>
  )
}

export default App
