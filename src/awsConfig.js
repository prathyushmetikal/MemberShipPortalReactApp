import { Amplify } from 'aws-amplify';

Amplify.configure({
  Auth: {
    region: 'eu-north-1', // change to yours
    userPoolId: 'eu-north-1_ha7x8uE6T',
    userPoolWebClientId: 'ohnrhlonk3oqgokmcr25sdkmj'
  }
});
