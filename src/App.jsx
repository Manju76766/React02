import Card from './Compontes/Card'

const App = () => {
  const user = [
    {
      names: 'A',
      company: 'Amzon',
      time: '5 days ago',
      title: 'Junior UI/UX Designer',
      tag1: 'Contract',
      tag2: 'Remote',
      amount: '$100/hr',
      location: 'Delhi , India'
    },
    {
      names: 'G',
      company: 'Google',
      time: '8 days ago',
      title: 'Junior UI Designer',
      tag1: 'Frontend',
      tag2: 'Remote',
      amount: '$150/hr',
      location: 'Usa , India'
    },
    {
      names: 'M',
      company: 'Microsoft',
      time: '2 days ago',
      title: 'React Developer',
      tag1: 'Full-Time',
      tag2: 'Hybrid',
      amount: '$120/hr',
      location: 'Bangalore , India'
    },
    {
      names: 'N',
      company: 'Netflix',
      time: '1 day ago',
      title: 'UI Designer',
      tag1: 'Part-Time',
      tag2: 'Remote',
      amount: '$90/hr',
      location: 'Chennai , India'
    },
    {
      names: 'F',
      company: 'Facebook',
      time: '6 days ago',
      title: 'Frontend Developer',
      tag1: 'Internship',
      tag2: 'Remote',
      amount: '$80/hr',
      location: 'Hyderabad , India'
    },
    {
      names: 'T',
      company: 'Tesla',
      time: '10 days ago',
      title: 'Product Designer',
      tag1: 'Contract',
      tag2: 'Onsite',
      amount: '$200/hr',
      location: 'Pune , India'
    }
  ]

  return (
    <>
      {user.map((ele) => (
        <Card
          names={ele.names}
          company={ele.company}
          time={ele.time}
          title={ele.title}
          tag1={ele.tag1}
          tag2={ele.tag2}
          amount={ele.amount}
          location={ele.location}
        />
      ))}
    </>
  )
}

export default App