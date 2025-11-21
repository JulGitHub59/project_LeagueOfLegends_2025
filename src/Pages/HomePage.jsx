import LeagueImage from '/assets/Lol-wallpaper.jpg'

function HomePage() {
    return (
        <div className='App'>
            <div
                style={{
                    height: "100vh",
                    width: "100vw",
                    backgroundImage: `url(${LeagueImage})`
                }}>
                <div className='d-flex flex-row justify-content-evenly vh-100 align-items-center'>
                    <h1 className='text-warning text-center'>League of Legends</h1>
                </div>
            </div>
        </div>
    );
}

export default HomePage;

