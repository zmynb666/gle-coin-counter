"use client"
import { useEffect, useState } from "react";
import styled from "styled-components";
import { CoinCounter } from "@/components/CoinCounter/CoinCounter";
import { Loading } from "@/components/Loading";

const HomeContainer = styled.div`
  display: flex;
  flex-direction: column;
  padding: 0 10%
`

export default function Home() {
    const [opencvReady, setOpencvReady] = useState(false)

    useEffect(() => {
        const checkOpencv = setInterval(() => {
            if ((window as any).cv) {
                clearInterval(checkOpencv)
                console.log('OpenCV.js ready')
                setOpencvReady(true)
            }
        }, 100)
        return () => clearInterval(checkOpencv)
    }, []);

    return (
        <HomeContainer>
            {opencvReady && <CoinCounter />}
            {!opencvReady && <Loading />}
        </HomeContainer>
    )
}
