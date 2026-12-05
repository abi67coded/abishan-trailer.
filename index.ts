import {registerRoot} from 'remotion';
import {MyVideo} from './Video';

const Root = () => {
  return <MyVideo />;
};

registerRoot(Root);