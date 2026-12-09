import { useState } from 'react'


const StatisticLine = ({text, value}) => {
  return (
    <tr>
      <td>{text}</td>
      <td>{value}</td>
    </tr>
  )
}

const Statistics = ({good, neutral, bad}) => {
  
  const all = good + neutral + bad

  const average = all === 0 ? 0 : (good - bad) / all

  const positive = all === 0 ? 0 : (good / all) * 100
  
  if (all > 0) {
    return (
      <table>
        <tbody>
          <StatisticLine text='good' value={good}/>
          <StatisticLine text='neutral' value={neutral}/>
          <StatisticLine text='bad' value={bad}/>
          <StatisticLine text='all' value={all}/>
          <StatisticLine text='average' value={average}/>
          <StatisticLine text='positive' value={positive + '%'}/>
        </tbody>
      </table>
    )
  }
  else {
    return (
      <p> No feedback given </p>
    )
  }
}



const App = () => {
  // save clicks of each button to its own state
  const [good, setGood] = useState(0)
  const [neutral, setNeutral] = useState(0)
  const [bad, setBad] = useState(0)
  
  
  const handleGood = () => setGood(good + 1)
  
  const handeNeutral = () => setNeutral(neutral + 1)
  
  const handleBad = () => setBad(bad + 1)
  
  

  return (
    <div>
      <h1>give feedback</h1>

      <button onClick={handleGood}>
        'good'
      </button>
      <button onClick={handeNeutral}>
        'neutral'
      </button>
      <button onClick={handleBad}>
        'bad'
      </button>

      <h1>statistics</h1>
      <Statistics good={good} neutral={neutral} bad = {bad}/>
    </div>
  )
}

export default App