import React from 'react'
import { useState, useEffect } from 'react'
import { getAllVideos } from '../services/allApi'

import { Col, Row } from 'react-bootstrap'
import VideoCard from './VideoCard'

function View() {

  const [allVideos, setAllVideos] = useState([])
  
  const getVideos = async () => {
    const resp = await getAllVideos();
    const { data } = resp;
    setAllVideos(data)
  }

  useEffect(() => {
    getVideos()
  }, [])


  return (
    <>
      <Row className="g-4">
        {
          allVideos?.map((item => (
            <Col sm={12} md={6} lg={4} xl={3}>
              <VideoCard displayVideo= {item} />
            </Col>
          )))
        }

      </Row>
    </>
  )
}

export default View
