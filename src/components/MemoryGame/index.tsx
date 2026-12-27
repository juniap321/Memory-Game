import Header from "../../assets/layout/Header"
import backgroundImage from "../../assets/memory-game-background.png.png"
const MemoryGame = () => {
  return (
    <div className="h-dvh w-full overflow-hidden bg-cover bg-center bg-no-repeat px-2 py-2 text-white sm:px-5 sm:py-4"
    style = {{backgroundImage: `url(${backgroundImage})`}}>
        <div className="">
            <Header />
        </div>
    </div>
    
  )
}

export default MemoryGame
