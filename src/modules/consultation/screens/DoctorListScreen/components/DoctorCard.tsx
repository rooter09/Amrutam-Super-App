import type {ReactElement} from 'react';
import {memo, useCallback, useMemo} from 'react';

import {View} from 'react-native';

import {Avatar, Badge, Card, Typography} from '@/core/components';
import {useTheme} from '@/core/theme';

import type {Doctor} from '../../../types/consultation.types';

import {makeStyles} from './DoctorCard.styles';
import {HighlightedText} from './HighlightedText';

export interface DoctorCardProps {
  doctor: Doctor;
  onPress: (doctorId: string) => void;
  searchQuery?: string;
}

const RATING_DECIMALS = 1;

function DoctorCardBase({doctor, onPress, searchQuery}: DoctorCardProps): ReactElement {
  const theme = useTheme();
  const styles = useMemo(() => makeStyles(theme), [theme]);
  const handlePress = useCallback(() => onPress(doctor.id), [doctor.id, onPress]);

  const accessibilityLabel = `Dr. ${doctor.name}, ${doctor.specialty}, rated ${doctor.rating.toFixed(RATING_DECIMALS)} out of 5 from ${doctor.reviewCount} reviews, consultation fee ₹${doctor.consultationFee}, ${doctor.isAvailable ? 'available' : 'unavailable'}`;

  return (
    <Card
      onPress={handlePress}
      elevation={1}
      style={styles.card}
      accessibilityLabel={accessibilityLabel}
      testID={`doctor-card-${doctor.id}`}>
      <Card.Body>
        <View style={styles.row}>
          <Avatar uri={doctor.avatarUrl} fallbackText={doctor.name} size="lg" />
          <View style={styles.info}>
            <View style={styles.nameRow}>
              <View style={styles.nameTextWrapper}>
                <HighlightedText
                  text={doctor.name}
                  query={searchQuery}
                  variant="body"
                  weight="semiBold"
                  numberOfLines={1}
                />
              </View>
              <Badge
                label={doctor.isAvailable ? 'Available' : 'Unavailable'}
                status={doctor.isAvailable ? 'success' : 'neutral'}
                size="sm"
              />
            </View>
            <HighlightedText
              text={doctor.specialty}
              query={searchQuery}
              variant="bodySmall"
              color={theme.colors.textSecondary}
              numberOfLines={1}
            />
            <View style={styles.metaRow}>
              <Typography variant="caption" color={theme.colors.textSecondary}>
                {`★ ${doctor.rating.toFixed(RATING_DECIMALS)} (${doctor.reviewCount})`}
              </Typography>
              <Typography variant="bodySmall" weight="semiBold">
                {`₹${doctor.consultationFee}`}
              </Typography>
            </View>
          </View>
        </View>
      </Card.Body>
    </Card>
  );
}

export const DoctorCard = memo(DoctorCardBase);
DoctorCard.displayName = 'DoctorCard';
