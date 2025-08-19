import React, { useState } from 'react';
import axios from 'axios';
import {
  Container,
  Button,
  Typography,
  Box,
  TextField,
  Grid,
  List,
  ListItem,
} from '@mui/material';

function App_old() {
  const [url, setUrl] = useState('');
  const [story, setStory] = useState('');
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    setLoading(true);
    setResult(null);
    try {
      const response = await axios.post('http://localhost:4000/api/generate-test', { url, story });
      console.log(response.data);
      setResult(response.data);
    } catch (err) {
      setResult({ error: err.message });
    }
    setLoading(false);
  };

  return (
    <Container>
      <Box
        sx={{
          marginTop: 8,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          padding: 3,
          border: '1px solid #ddd',
          borderRadius: 2,
          boxShadow: 3,
        }}
      >
        <Grid container spacing={2}>
          <Typography component="h1" variant="h5" pb="3px">
            AI Test Case Generator
          </Typography>
        </Grid>

        <Box sx={{ paddingBottom: "10px", width: "100%" }}>
          <TextField
            id="url"
            label="Enter App URL"
            variant="outlined"
            onChange={(e) => setUrl(e.target.value)}
            value={url}
            fullWidth size='small' />
        </Box>
        <Box sx={{ paddingBottom: "10px", width: "100%" }}>
          <TextField
            id="story"
            label="Jira Story"
            placeholder='Paste JIRA Story...'
            multiline
            onChange={(e) => setStory(e.target.value)}
            value={story}
            fullWidth size='small' maxRows={8} minRows={8}/>
        </Box>
        <Box sx={{ paddingBottom: "10px", width: "100%" }}>
          <Button
            variant="contained"
            onClick={handleGenerate}>
            {loading ? 'Generating...' : 'Generate & Run Test'}
          </Button>
        </Box>
        <Box sx={{ paddingBottom: "10px", width: "100%", minHeight: "500px", overflow: 'auto'}}>
          <h2 className="font-semibold mb-2">Result:</h2>
          <Grid container spacing={2}>
            <Grid size={2} >Total Test: - {result ? result.output.length : 0}</Grid>
            <Grid size={2} >Passed: - {result ? result.output.filter(test => test.status == 'passed').length : 0}</Grid>
            <Grid size={2} >Failed: - {result ? result.output.filter(test => test.status == 'failed').length : 0}</Grid>
          </Grid>
          {result && result.output.map( test => (
            <>
            <Typography component="h5" variant="h5" pb="3px">
                {test.name} 
              </Typography>
              <List>
                {test.steps && test.steps.map(step => (
                  <ListItem>
                    <Box component='div'>
                      {step.name} - <img src={step.screenshot} height={50} width={50}/>
                    </Box>
                  </ListItem>
                ))}
              </List>
            </>
            ))}
        </Box>
      </Box>
    </Container>
  );
}

export default App;