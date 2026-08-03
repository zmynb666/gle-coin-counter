"use client"
import styled from "styled-components";
import { CoinCounterSummaryProps } from "@/components/CoinCounterSummary/CoinCounterSummary.types";

const CoinCounterSummaryContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
`

const StatusBar = styled.div`
  background-color: #000000;
  color: #AAAAAA;
  font-size: 0.75rem;
  text-align: center;
  padding: 0.25rem 1rem;
  border-radius: 0 0 6px 6px;
  letter-spacing: 0.05em;
`

const CoinCounterSummaryText = styled.div`
  text-align: center;
  margin: 1rem 0;
`

const CoinCounterSummaryHeader = styled.h2`
  font-size: 1.8rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
`

const CoinCount = styled.p`
  font-size: 3rem;
  font-weight: 700;
  color: #4CAF50;
`

export const CoinCounterSummary = ({ count }: CoinCounterSummaryProps) => {
    return (
        <CoinCounterSummaryContainer>
            <StatusBar>
                ● 检测完成 · Hough Circle Detection
            </StatusBar>
            <CoinCounterSummaryText>
                <CoinCounterSummaryHeader>
                    检测到硬币
                </CoinCounterSummaryHeader>
                <CoinCount>
                    {count} 个
                </CoinCount>
            </CoinCounterSummaryText>
        </CoinCounterSummaryContainer>
    )
}
