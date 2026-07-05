import type {ReactElement} from 'react';
import {memo, useMemo} from 'react';

import {View} from 'react-native';

import {Card, Skeleton} from '@/core/components';
import {useTheme} from '@/core/theme';

import {makeStyles} from './DoctorCard.styles';

const AVATAR_SIZE = 64;
const NAME_LINE_HEIGHT = 16;
const META_LINE_HEIGHT = 12;
const NAME_WIDTH = '60%';
const SPECIALTY_WIDTH = '45%';
const META_WIDTH = '30%';

function DoctorCardSkeletonBase(): ReactElement {
  const theme = useTheme();
  const styles = useMemo(() => makeStyles(theme), [theme]);

  return (
    <Card elevation={1} style={styles.card} testID="doctor-card-skeleton">
      <Card.Body>
        <View style={styles.row}>
          <Skeleton variant="circle" width={AVATAR_SIZE} />
          <View style={styles.info}>
            <Skeleton variant="text" width={NAME_WIDTH} height={NAME_LINE_HEIGHT} />
            <View style={styles.skeletonLine}>
              <Skeleton variant="text" width={SPECIALTY_WIDTH} height={META_LINE_HEIGHT} />
            </View>
            <View style={styles.skeletonLine}>
              <Skeleton variant="text" width={META_WIDTH} height={META_LINE_HEIGHT} />
            </View>
          </View>
        </View>
      </Card.Body>
    </Card>
  );
}

export const DoctorCardSkeleton = memo(DoctorCardSkeletonBase);
DoctorCardSkeleton.displayName = 'DoctorCardSkeleton';
