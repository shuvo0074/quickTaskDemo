import React, {memo, ReactNode} from 'react';
import {View, StyleSheet, ViewStyle, TouchableOpacity} from 'react-native';
import {useTheme} from '@theme/index';

interface CardProps {
  children: ReactNode;
  onPress?: () => void;
  style?: ViewStyle;
  padding?: number;
}

const Card: React.FC<CardProps> = memo(({children, onPress, style, padding = 16}) => {
  const {colors} = useTheme();

  const cardStyle: ViewStyle = {
    backgroundColor: colors.card,
    borderRadius: 12,
    padding,
    shadowColor: colors.shadow,
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  };

  if (onPress) {
    return (
      <TouchableOpacity
        style={[cardStyle, style]}
        onPress={onPress}
        activeOpacity={0.7}>
        {children}
      </TouchableOpacity>
    );
  }

  return <View style={[cardStyle, style]}>{children}</View>;
});

Card.displayName = 'Card';

export default Card;

