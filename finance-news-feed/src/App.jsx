import { useEffect, useState } from 'react'
import NewsCard from './components/Card'
import axios from 'axios'
import SearchBar from './components/SearchBar'

import './App.css'

function App() {


  const [feed, setFeed] = useState([])
  const [filtered, setFiltered] = useState([])
  const [query, setQuery] = useState('')


  
// add a function to decide the important of news 
  const HIGH_IMPACT_KEYWORDS = [
  // Macro / Fed
  'federal reserve', 'fed rate', 'interest rate', 'rate hike', 'rate cut',
  'inflation', 'cpi', 'gdp', 'recession', 'unemployment', 'payrolls',

  // Markets
  'nasdaq', 's&p 500', 'dow jones', 'market crash', 'selloff', 'rally',
  'earnings', 'revenue miss', 'guidance cut', 'bankruptcy', 'default',

  // DXY
  'dollar index', 'dxy', 'federal funds', 'treasury yield', 'bond yield',
  'ecb', 'bank of japan', 'boj', 'currency', 'forex',

  // Geopolitical
  'war', 'invasion', 'sanctions', 'nuclear', 'military strike',
  'taiwan', 'china tariff', 'trade war', 'oil embargo', 'opec',

  // Big tech (NASDAQ movers)
  'nvidia', 'apple', 'microsoft', 'meta', 'google', 'amazon', 'tesla',
  'semiconductor', 'ai chip', 'export ban',
]

  const feeds = [
  // Business & Markets
  
  'https://rss.nytimes.com/services/xml/rss/nyt/Business.xml',
  'https://feeds.bloomberg.com/markets/news.rss',
  'https://www.cnbc.com/id/10000664/device/rss/rss.html', // CNBC markets
  'https://www.cnbc.com/id/19854910/device/rss/rss.html', // CNBC tech

  // Geopolitical
  
  'https://rss.nytimes.com/services/xml/rss/nyt/World.xml',
]
 
 
  const RSS_PROXY = 'https://api.rss2json.com/v1/api.json?rss_url='


  const checkIsBreaking = (title)=>{
    return HIGH_IMPACT_KEYWORDS.some(word => 
      title.toLowerCase().includes(word.toLocaleLowerCase())
    )
  }

  const search = ()=>{
    
    if(!query || query.trim() === ''){
      setFiltered(feed)
      return
    }
    else{
      const res = feed.filter(item => 
      item.title?.toLowerCase().includes(query.toLowerCase()) ||
      item.categories?.some(cat => cat.toLowerCase().includes(query.toLowerCase())) ||
      item.link?.toLowerCase().includes(query.toLowerCase())
    )
    setFiltered(res)
    }

  }

  const fetchOne = async (url)=>{
    try{
      const res = await axios.get(`${RSS_PROXY}${encodeURIComponent(url)}`)
      
      return res.data['items'].map(item =>({
        author : item.author,
        content: item.content,
        desc: item.description,
        link:item.link,
        pubDate:item.pubDate,
        categories:item.categories,
        title:item.title

      }))
      
    }catch(err){
      console.log(err)
    }
  }


  const fetchAll = async ()=>{
    const results = await Promise.all(feeds.map(fetchOne))
    const all = results.flat()
    all.sort((a,b)=> new Date(a.pubDate) - new Date(b.pubDate))
    console.log(all)
    setFeed(all)
    setFiltered(all)
  }

  useEffect(()=>{
    fetchAll()
  },[])

  useEffect(()=>{
    search()
  },[query])




  return (
    <>
    

      <div className='container'>
        <SearchBar value={query} onChange={setQuery} placeholder='Search for a headline, category or source'/>
          {filtered.map(item => (
            <NewsCard key={item.id}
             headline={item.title}
              time={item.pubDate} 
              isBreaking={checkIsBreaking(item.title)} 
              source={new URL(item.link).hostname.replace("www.",'')}
              categories={item.categories}
              />
          ))}
      </div>

    </>
  )
}

export default App
