import { useCallback, useEffect, useState } from "react"
import { NavLink } from "react-router"
import ApiClient from "../../utils/ApiClient"

interface Movie {
    _id : string,
    judul : string,
    tahunRilis : string,
    sutradara : string,
    createdAt : string,
    updatedAt : string
}

function Movies() {
    const [Movies, setMovies] = useState <Movie[]>([])
    const [loading, setLoading] = useState <boolean > (true)

    const fetchMovies = useCallback(async () => {
        setLoading(true)
        const response = await ApiClient.get("/movies")

        if(response.status == 201) {
            setMovies(response.data.data)
            setLoading(false)
        }
    }, [])

    useEffect(() => {
        fetchMovies()
    }, [fetchMovies])

    const handleDelete = async (movieId : String) => {
        const response = await ApiClient.delete(`/movie/${movieId}`)

            if (response.status == 201){
                fetchMovies()
            }
    }


    return <div className="container mx-auto">
        <div className="d-flex justify-content-between mb-3">
            <h2>Movie page</h2>
            <NavLink to="/list-movies/add-movie" className="btn btn-primary">Add Movie</NavLink>
        </div>
        <div>
            <table className="table">
                <thead>
                    <th>No</th> 
                    <th>judul</th> 
                    <th>Tahun Rilis</th> 
                    <th>Sutradara</th> 
                    <th>Aksi</th>
                </thead>
                <tbody>
                    {
                        loading && <tr>
                            <td colSpan={5}>loading.....</td>
                        </tr>

                    }
                    {
                        Movies.length > 0 && Movies.map((movie,index)=> {
                            return <tr key = {movie._id}>
                                <td>{index + 1}</td>
                                <td>{movie.judul}</td>
                                <td>{movie.tahunRilis}</td>
                                <td>{movie.sutradara}</td>
                                <td>
                                <button className="btn btn-danger" onClick={() => handleDelete(movie._id)}>delete</button>
                                </td>
                            </tr>
                        })
                    }
                </tbody>
            </table>
        </div>
    </div>
}   

export default Movies