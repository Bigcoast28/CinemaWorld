
        // Sample movie data
        const movies = [
            {
                id: 1,
                title: "Interstellar",
                poster: "http://static.photos/technology/640x360/1",
                rating: "4.8/5",
                genre: "Science-fiction, Aventure",
                duration: "2h 49min",
                director: "Christopher Nolan",
                actors: "Matthew McConaughey, Anne Hathaway, Jessica Chastain",
                synopsis: "Un groupe d'explorateurs utilise un vaisseau spatial récemment découvert pour franchir les trous de ver et explorer les possibilités de voyage interstellaire alors que l'humanité lutte pour sa survie."
            },
            {
                id: 2,
                title: "The Dark Knight",
                poster: "http://static.photos/black/640x360/2",
                rating: "4.9/5",
                genre: "Action, Thriller",
                duration: "2h 32min",
                director: "Christopher Nolan",
                actors: "Christian Bale, Heath Ledger, Aaron Eckhart",
                synopsis: "Batman s'allie avec James Gordon et Harvey Dent pour lutter contre le chaos organisé semé par un criminel connu sous le nom de Joker."
            },
            {
                id: 3,
                title: "Inception",
                poster: "http://static.photos/abstract/640x360/3",
                rating: "4.7/5",
                genre: "Science-fiction, Thriller",
                duration: "2h 28min",
                director: "Christopher Nolan",
                actors: "Leonardo DiCaprio, Joseph Gordon-Levitt, Ellen Page",
                synopsis: "Un voleur qui s'infiltre dans les rêves des autres pour voler leurs secrets doit accomplir l'inverse : implanter une idée dans l'esprit d'une cible."
            },
            {
                id: 4,
                title: "Pulp Fiction",
                poster: "http://static.photos/vintage/640x360/4",
                rating: "4.8/5",
                genre: "Crime, Drame",
                duration: "2h 34min",
                director: "Quentin Tarantino",
                actors: "John Travolta, Uma Thurman, Samuel L. Jackson",
                synopsis: "Les vies de deux hommes de main, d'un boxeur, de la femme d'un gangster et d'un couple de petits braqueurs s'entrecroisent dans une histoire de crime à Los Angeles."
            },
            {
                id: 5,
                title: "The Shawshank Redemption",
                poster: "http://static.photos/blue/640x360/5",
                rating: "4.9/5",
                genre: "Drame",
                duration: "2h 22min",
                director: "Frank Darabont",
                actors: "Tim Robbins, Morgan Freeman, Bob Gunton",
                synopsis: "Deux hommes emprisonnés se lient d'amitié au fil des ans, trouvant réconfort et rédemption ultime grâce à des actes de décence commune."
            },
            {
                id: 6,
                title: "The Godfather",
                poster: "http://static.photos/vintage/640x360/6",
                rating: "4.9/5",
                genre: "Crime, Drame",
                duration: "2h 55min",
                director: "Francis Ford Coppola",
                actors: "Marlon Brando, Al Pacino, James Caan",
                synopsis: "Le patriarche vieillissant d'une dynastie criminelle organise le transfert de son empire clandestin à son fils réticent."
            },
            {
                id: 7,
                title: "Fight Club",
                poster: "http://static.photos/black/640x360/7",
                rating: "4.6/5",
                genre: "Drame",
                duration: "2h 19min",
                director: "David Fincher",
                actors: "Brad Pitt, Edward Norton, Helena Bonham Carter",
                synopsis: "Un employé de bureau insomniaque et un fabricant de savon diabolique forment un club de combat souterrain qui évolue vers quelque chose de bien plus grand."
            },
            {
                id: 8,
                title: "The Matrix",
                poster: "http://static.photos/technology/640x360/8",
                rating: "4.7/5",
                genre: "Action, Science-fiction",
                duration: "2h 16min",
                director: "Lana Wachowski, Lilly Wachowski",
                actors: "Keanu Reeves, Laurence Fishburne, Carrie-Anne Moss",
                synopsis: "Un pirate informatique apprend d'insurgés mystérieux la véritable nature de sa réalité et son rôle dans la guerre contre ses contrôleurs."
            }
        ];

        // Display movies
        const moviesContainer = document.getElementById('moviesContainer');
        
        function displayMovies(moviesToDisplay) {
            moviesContainer.innerHTML = '';
            
            moviesToDisplay.forEach(movie => {
                const movieCard = document.createElement('div');
                movieCard.className = 'col-md-6 col-lg-4 col-xl-3';
                movieCard.innerHTML = `
                    <div class="card movie-card">
                        <img src="${movie.poster}" class="movie-poster" alt="${movie.title}">
                        <div class="card-body">
                            <h5 class="movie-title">${movie.title}</h5>
                            <div class="rating">
                                <i class="bi bi-star-fill"></i>
                                <i class="bi bi-star-fill"></i>
                                <i class="bi bi-star-fill"></i>
                                <i class="bi bi-star-fill"></i>
                                <i class="bi bi-star${movie.rating.startsWith('4.') ? '-half' : '-fill'}"></i>
                                <span class="ms-2">${movie.rating}</span>
                            </div>
                            <button class="btn btn-details w-100" onclick="showMovieDetails(${movie.id})">
                                Voir détails
                            </button>
                        </div>
                    </div>
                `;
                moviesContainer.appendChild(movieCard);
            });
        }

        // Search functionality
        const searchInput = document.getElementById('searchInput');
        
        searchInput.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase();
            const filteredMovies = movies.filter(movie => 
                movie.title.toLowerCase().includes(searchTerm)
            );
            displayMovies(filteredMovies);
        });

        // Show movie details in modal
        function showMovieDetails(movieId) {
            const movie = movies.find(m => m.id === movieId);
            if (!movie) return;
            
            document.getElementById('movieModalTitle').textContent = movie.title;
            document.getElementById('modalPoster').src = movie.poster;
            document.getElementById('modalRating').textContent = movie.rating;
            document.getElementById('modalGenre').textContent = movie.genre;
            document.getElementById('modalDuration').textContent = movie.duration;
            document.getElementById('modalDirector').textContent = movie.director;
            document.getElementById('modalActors').textContent = movie.actors;
            document.getElementById('modalSynopsis').textContent = movie.synopsis;
            
            const modal = new bootstrap.Modal(document.getElementById('movieModal'));
            modal.show();
        }

        // Initialize
        displayMovies(movies);