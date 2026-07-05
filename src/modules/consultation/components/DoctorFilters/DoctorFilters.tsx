import type {ReactElement} from 'react';
import {memo, useCallback, useEffect, useMemo} from 'react';

import {View} from 'react-native';

import {BottomSheet, Button, Typography} from '@/core/components';
import {useTheme} from '@/core/theme';

import {AYURVEDIC_SPECIALIZATIONS, SPOKEN_LANGUAGES} from '@/shared/mocks/faker';

import {useDoctorFilters} from '../../hooks/useDoctorFilters';
import type {ConsultationType, DoctorGender} from '../../types/consultation.types';

import {makeStyles} from './DoctorFilters.styles';
import {FilterChip} from './FilterChip';
import {FilterSlider} from './FilterSlider';

export interface DoctorFiltersSheetProps {
  visible: boolean;
  onClose: () => void;
}

const RATING_MIN = 0;
const RATING_MAX = 5;
const RATING_STEP = 0.5;
const RATING_DECIMALS = 1;

const EXPERIENCE_MIN = 0;
const EXPERIENCE_MAX = 30;
const EXPERIENCE_STEP = 1;

const PRICE_MIN = 0;
const PRICE_MAX = 2500;
const PRICE_STEP = 100;

const GENDER_OPTIONS: {label: string; value: DoctorGender}[] = [
  {label: 'Male', value: 'male'},
  {label: 'Female', value: 'female'},
];

const CONSULTATION_TYPE_OPTIONS: {label: string; value: ConsultationType}[] = [
  {label: 'Video', value: 'video'},
  {label: 'Audio', value: 'audio'},
  {label: 'In Person', value: 'in_person'},
];

function formatRating(value: number): string {
  return value === RATING_MIN ? 'Any' : `${value.toFixed(RATING_DECIMALS)}+ ★`;
}

function formatExperience(value: number): string {
  return value === EXPERIENCE_MIN ? 'Any' : `${value}+ yrs`;
}

function formatPrice(value: number): string {
  return value === PRICE_MIN ? 'Any' : `Up to ₹${value}`;
}

function DoctorFiltersSheetBase({visible, onClose}: DoctorFiltersSheetProps): ReactElement {
  const theme = useTheme();
  const styles = useMemo(() => makeStyles(theme), [theme]);
  const {draftFilters, beginEditing, updateDraftFilter, applyFilters, resetFilters} =
    useDoctorFilters();

  useEffect(() => {
    if (visible) beginEditing();
  }, [visible, beginEditing]);

  const handleToggleSpecialty = useCallback(
    (specialty: string) => {
      const current = draftFilters.specialties ?? [];
      const next = current.includes(specialty)
        ? current.filter(item => item !== specialty)
        : [...current, specialty];
      updateDraftFilter('specialties', next.length > 0 ? next : undefined);
    },
    [draftFilters.specialties, updateDraftFilter],
  );

  const handleToggleLanguage = useCallback(
    (language: string) => {
      const current = draftFilters.languages ?? [];
      const next = current.includes(language)
        ? current.filter(item => item !== language)
        : [...current, language];
      updateDraftFilter('languages', next.length > 0 ? next : undefined);
    },
    [draftFilters.languages, updateDraftFilter],
  );

  const handleSelectGender = useCallback(
    (value: string) => {
      updateDraftFilter(
        'gender',
        draftFilters.gender === value ? undefined : (value as DoctorGender),
      );
    },
    [draftFilters.gender, updateDraftFilter],
  );

  const handleSelectConsultationType = useCallback(
    (value: string) => {
      updateDraftFilter(
        'consultationType',
        draftFilters.consultationType === value ? undefined : (value as ConsultationType),
      );
    },
    [draftFilters.consultationType, updateDraftFilter],
  );

  const handleToggleAvailability = useCallback(() => {
    updateDraftFilter('isAvailable', draftFilters.isAvailable ? undefined : true);
  }, [draftFilters.isAvailable, updateDraftFilter]);

  const handleRatingChange = useCallback(
    (next: number) => updateDraftFilter('minRating', next > RATING_MIN ? next : undefined),
    [updateDraftFilter],
  );

  const handleExperienceChange = useCallback(
    (next: number) => updateDraftFilter('minExperience', next > EXPERIENCE_MIN ? next : undefined),
    [updateDraftFilter],
  );

  const handlePriceChange = useCallback(
    (next: number) => updateDraftFilter('maxFee', next > PRICE_MIN ? next : undefined),
    [updateDraftFilter],
  );

  const handleApply = useCallback(() => {
    applyFilters();
    onClose();
  }, [applyFilters, onClose]);

  const handleReset = useCallback(() => resetFilters(), [resetFilters]);

  return (
    <BottomSheet
      visible={visible}
      onClose={onClose}
      title="Filter Doctors"
      size="fullScreen"
      testID="doctor-filters-sheet">
      <View style={styles.section}>
        <View style={styles.sectionTitle}>
          <Typography variant="h6">Ayurvedic Specialization</Typography>
        </View>
        <View style={styles.chipRow}>
          {AYURVEDIC_SPECIALIZATIONS.map(specialty => (
            <FilterChip
              key={specialty}
              label={specialty}
              value={specialty}
              selected={(draftFilters.specialties ?? []).includes(specialty)}
              onPress={handleToggleSpecialty}
              testID={`filter-specialty-${specialty}`}
            />
          ))}
        </View>
      </View>

      <View style={styles.section}>
        <View style={styles.sectionTitle}>
          <Typography variant="h6">Gender</Typography>
        </View>
        <View style={styles.chipRow}>
          {GENDER_OPTIONS.map(option => (
            <FilterChip
              key={option.value}
              label={option.label}
              value={option.value}
              selected={draftFilters.gender === option.value}
              onPress={handleSelectGender}
              testID={`filter-gender-${option.value}`}
            />
          ))}
        </View>
      </View>

      <View style={styles.section}>
        <View style={styles.sectionTitle}>
          <Typography variant="h6">Language</Typography>
        </View>
        <View style={styles.chipRow}>
          {SPOKEN_LANGUAGES.map(language => (
            <FilterChip
              key={language}
              label={language}
              value={language}
              selected={(draftFilters.languages ?? []).includes(language)}
              onPress={handleToggleLanguage}
              testID={`filter-language-${language}`}
            />
          ))}
        </View>
      </View>

      <View style={styles.section}>
        <View style={styles.sectionTitle}>
          <Typography variant="h6">Consultation Type</Typography>
        </View>
        <View style={styles.chipRow}>
          {CONSULTATION_TYPE_OPTIONS.map(option => (
            <FilterChip
              key={option.value}
              label={option.label}
              value={option.value}
              selected={draftFilters.consultationType === option.value}
              onPress={handleSelectConsultationType}
              testID={`filter-consultation-type-${option.value}`}
            />
          ))}
        </View>
      </View>

      <View style={styles.section}>
        <View style={styles.sectionTitle}>
          <Typography variant="h6">Availability</Typography>
        </View>
        <View style={styles.chipRow}>
          <FilterChip
            label="Available Now"
            value="available"
            selected={Boolean(draftFilters.isAvailable)}
            onPress={handleToggleAvailability}
            testID="filter-availability"
          />
        </View>
      </View>

      <View style={styles.section}>
        <FilterSlider
          label="Minimum Rating"
          value={draftFilters.minRating ?? RATING_MIN}
          minimumValue={RATING_MIN}
          maximumValue={RATING_MAX}
          step={RATING_STEP}
          formatValue={formatRating}
          onValueChange={handleRatingChange}
          testID="filter-rating-slider"
        />
        <FilterSlider
          label="Minimum Experience"
          value={draftFilters.minExperience ?? EXPERIENCE_MIN}
          minimumValue={EXPERIENCE_MIN}
          maximumValue={EXPERIENCE_MAX}
          step={EXPERIENCE_STEP}
          formatValue={formatExperience}
          onValueChange={handleExperienceChange}
          testID="filter-experience-slider"
        />
        <FilterSlider
          label="Price"
          value={draftFilters.maxFee ?? PRICE_MIN}
          minimumValue={PRICE_MIN}
          maximumValue={PRICE_MAX}
          step={PRICE_STEP}
          formatValue={formatPrice}
          onValueChange={handlePriceChange}
          testID="filter-price-slider"
        />
      </View>

      <View style={styles.actions}>
        <View style={styles.resetButton}>
          <Button
            label="Reset"
            onPress={handleReset}
            variant="ghost"
            testID="filter-reset-button"
          />
        </View>
        <View style={styles.applyButton}>
          <Button
            label="Apply"
            onPress={handleApply}
            variant="primary"
            testID="filter-apply-button"
          />
        </View>
      </View>
    </BottomSheet>
  );
}

export const DoctorFiltersSheet = memo(DoctorFiltersSheetBase);
DoctorFiltersSheet.displayName = 'DoctorFiltersSheet';
