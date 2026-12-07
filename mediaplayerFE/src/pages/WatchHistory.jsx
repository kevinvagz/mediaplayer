import { removeVideoFromHistory, getHistory } from '../services/allApi';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
//
import Button from 'react-bootstrap/Button';

function WatchHistory() {

    const [allHistory, setAllHistory] = useState([]);

    const getAllHistory = async () => {
        const resp = await getHistory();

        const { data } = resp;
        setAllHistory(data);
    };

    const removeVideo = async (id) => {
        await removeVideoFromHistory(id);
        getAllHistory();
    };

    useEffect(() => {
        getAllHistory();
    }, []);

    return (
        <>
            <div className='container mt-5 d-flex justify-content-between'>
                <h3 className='textStyle'>WATCH HISTORY</h3>
                <Link to={'/home'} style={{ textDecoration: 'none', color: 'white' }}>
                    <i className="fa-solid fa-arrow-left me-3"></i> BACK TO HOME
                </Link>
            </div>

            <table className='textStyle table mt-5 mb-5 container' data-bs-theme='dark'>

                {
                    allHistory?.length > 0 ?
                        (

                            <>
                                <thead>
                                    <tr>
                                        <th>#</th>
                                        <th>CAPTION</th>
                                        <th>URL</th>
                                        <th>TIME</th>
                                        <th>ACTION</th>
                                    </tr>
                                </thead>

                                <tbody>

                                    {allHistory.map(
                                        (item, index) =>

                                        (
                                            <tr key={index}>
                                                <td>{index + 1}</td>
                                                <td>{item.caption}</td>
                                                <td>{item.embededLink}</td>
                                                <td>{item.timeStamp}</td>
                                                <td>
                                                    <Button
                                                        variant="danger"
                                                        onClick={() => removeVideo(item.id)}
                                                    >
                                                        <i className="fa-solid fa-trash"></i>
                                                    </Button>
                                                </td>

                                            </tr>
                                        )
                                    )
                                    }

                                </tbody>
                            </>
                        )
                        :
                        (
                            <tbody>
                                <tr>
                                    <td colSpan={5} className='text-center text-danger fs-5 fw-semibold py-5'>
                                        No History Found
                                    </td>
                                </tr>
                            </tbody>
                        )
                }

            </table>
        </>
    )
}

export default WatchHistory;