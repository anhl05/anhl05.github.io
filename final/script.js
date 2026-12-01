
// MOVIE DATABASE

let movies = [

    {
        title: "Mean Girls",
        genre: "Comedy",
        description: "A new student navigates the complicated world of high school popularity."
    },

    {
        title: "Legally Blonde",
        genre: "Comedy",
        description: "A fun story about a girl who proves everyone wrong by going to Harvard Law."
    },

    {
        title: "The Notebook",
        genre: "Romance / Drama",
        description: "A romantic story about two people whose love lasts through the years."
    },

    {
        title: "Inside Out",
        genre: "Animation / Family",
        description: "A young girl's emotions work together as she adjusts to a new life."
    },

    {
        title: "Jurassic Park",
        genre: "Action / Adventure",
        description: "A theme park filled with dinosaurs turns into a dangerous adventure."
    },

    {
        title: "Spider-Man: No Way Home",
        genre: "Action / Adventure",
        description: "Spider-Man faces unexpected challenges when his identity becomes public."
    },

    {
        title: "Finding Nemo",
        genre: "Animation / Family",
        description: "A clownfish travels across the ocean to find his missing son."
    },

    {
        title: "Paddington",
        genre: "Comedy / Family",
        description: "A friendly bear finds a new home and family in London."
    },

    {
        title: "The Devil Wears Prada",
        genre: "Comedy / Drama",
        description: "A young woman enters the fast-paced world of fashion."
    },

    {
        title: "Interstellar",
        genre: "Science Fiction",
        description: "A group of astronauts travels through space to find a new home for humanity."
    },

    {
        title: "Coco",
        genre: "Animation / Family",
        description: "A young boy discovers the importance of family through a magical adventure."
    },

    {
        title: "Jumanji",
        genre: "Adventure / Comedy",
        description: "A group of friends gets pulled into a mysterious and dangerous game."
    }

];


// GO TO MOVIE PICKER

function goToPicker()
{
    document.getElementById("picker").scrollIntoView();
}


// RANDOM MOVIE PICKER

function pickMovie()
{
    // Choose a random movie from the list

    let randomNumber = Math.floor(Math.random() * movies.length);

    let selectedMovie = movies[randomNumber];


    // Display the movie information

    document.getElementById("movie-title").innerText = selectedMovie.title;

    document.getElementById("movie-genre").innerText = selectedMovie.genre;

    document.getElementById("movie-description").innerText = selectedMovie.description;

}


// SAVE WATCHED MOVIES

function saveWatched(movieID)
{
    let watchedMovie = document.getElementById(movieID).checked;

    localStorage.setItem("watched-" + movieID, watchedMovie);
}


// LOAD WATCHED MOVIES

function loadMovie(movieID)
{
    let savedMovie = localStorage.getItem("watched-" + movieID);

    if(savedMovie === "true")
    {
        document.getElementById(movieID).checked = true;
    }
}

// LOAD ALL SAVED MOVIES

function loadWatched()
{
    loadMovie("mean-girls");
    loadMovie("legally-blonde");
    loadMovie("notebook");
    loadMovie("inside-out");
    loadMovie("jurassic-park");
    loadMovie("spider-man");
    loadMovie("finding-nemo");
    loadMovie("paddington");
    loadMovie("devil-wears-prada");
    loadMovie("interstellar");
    loadMovie("coco");
    loadMovie("jumanji");
}


// LOAD SAVED CHECKLIST WHEN WEBSITE OPENS

loadWatched();