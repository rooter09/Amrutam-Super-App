import {StyleSheet} from 'react-native';

export function makeStyles(): ReturnType<typeof StyleSheet.create> {
  return StyleSheet.create({
    host: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
    },
  });
}
