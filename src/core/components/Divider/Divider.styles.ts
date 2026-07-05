import {StyleSheet} from 'react-native';

export function makeStyles(): ReturnType<typeof StyleSheet.create> {
  return StyleSheet.create({
    base: {alignSelf: 'stretch'},
  });
}
