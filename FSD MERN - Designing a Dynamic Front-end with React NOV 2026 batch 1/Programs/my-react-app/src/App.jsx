function HeaderComponent() {
  
  return <h2>Header Component </h2>
}

function FooterComponent() {
  return <h2>Footer Component </h2>
}

function App() {

  //return <div>Welcome to React JS Created by Akash Kale</div>
  return(
    <div>
      <HeaderComponent></HeaderComponent>
      <h1>React JS</h1>
      <p>Today we are learning React JS with Vite tool </p>
      <FooterComponent></FooterComponent>
    </div>
  )
}

export default App