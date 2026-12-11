import React from 'react'
import { useState, useEffect } from 'react'
import { getAllVideos } from '../services/allApi'

import { Col, Row } from 'react-bootstrap'
import VideoCard from './VideoCard'

function View({ uploadVideoStatus }) {

  const [deleteVideoStatus, setDeleteVideoStatus] = useState({})

  const [allVideos, setAllVideos] = useState([])
  
  const getVideos = async () => {
    const resp = await getAllVideos();
    const { data } = resp;
    setAllVideos(data)
  }

  useEffect (() => { getVideos() }
  , [uploadVideoStatus , deleteVideoStatus])


  return (
    <>
      <Row className='g-4' >
        {   
                           // item = object containing all 3 field detail of a video
          allVideos?.map((item => (
            <Col sm={12} md={6} lg={4} xl={3}>
              <VideoCard displayVideo= {item}
                setDeleteVideoStatus= {setDeleteVideoStatus}
              />
            </Col>
          )))
        }

      </Row>
    </>
  )
}

export default View
