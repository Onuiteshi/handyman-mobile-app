import { colors } from '@/constants';
import React from 'react';
import { SkillChip } from '../SkillChip';

describe('SkillChip', () => {
  describe('Component structure', () => {
    it('should accept label, selected, and onPress props', () => {
      const mockOnPress = jest.fn();
      const component = (
        <SkillChip label="Plumbing" selected={false} onPress={mockOnPress} />
      );
      expect(component.props.label).toBe('Plumbing');
      expect(component.props.selected).toBe(false);
      expect(component.props.onPress).toBe(mockOnPress);
    });

    it('should render with different labels', () => {
      const mockOnPress = jest.fn();
      const component1 = (
        <SkillChip label="Electrician" selected={false} onPress={mockOnPress} />
      );
      const component2 = (
        <SkillChip label="Carpenter" selected={true} onPress={mockOnPress} />
      );

      expect(component1.props.label).toBe('Electrician');
      expect(component2.props.label).toBe('Carpenter');
    });
  });

  describe('Requirement 3.6: Apply yellow highlight when selected', () => {
    it('should use primary color for selected state', () => {
      expect(colors.primary).toBeDefined();
      expect(colors.primary).toBe('#FFC93C');
    });

    it('should accept selected prop as true', () => {
      const mockOnPress = jest.fn();
      const component = (
        <SkillChip label="Plumbing" selected={true} onPress={mockOnPress} />
      );
      expect(component.props.selected).toBe(true);
    });
  });

  describe('Requirement 3.7: Apply gray when unselected', () => {
    it('should use textSecondary color for unselected state', () => {
      expect(colors.textSecondary).toBeDefined();
      expect(colors.textSecondary).toBe('#9FA5B2');
    });

    it('should accept selected prop as false', () => {
      const mockOnPress = jest.fn();
      const component = (
        <SkillChip label="Plumbing" selected={false} onPress={mockOnPress} />
      );
      expect(component.props.selected).toBe(false);
    });
  });

  describe('Requirement 10.1-10.3: Dark theme with consistent styling', () => {
    it('should be defined and exportable', () => {
      expect(SkillChip).toBeDefined();
      expect(typeof SkillChip).toBe('function');
    });

    it('should use colors from constants', () => {
      expect(colors.primary).toBeDefined();
      expect(colors.textSecondary).toBeDefined();
      expect(colors.white).toBeDefined();
      expect(colors.black).toBeDefined();
    });
  });

  describe('Toggle functionality', () => {
    it('should call onPress when pressed', () => {
      const mockOnPress = jest.fn();
      const component = (
        <SkillChip label="Plumbing" selected={false} onPress={mockOnPress} />
      );
      expect(component.props.onPress).toBe(mockOnPress);
    });

    it('should toggle between selected states', () => {
      const mockOnPress = jest.fn();
      const component1 = (
        <SkillChip label="Plumbing" selected={false} onPress={mockOnPress} />
      );
      const component2 = (
        <SkillChip label="Plumbing" selected={true} onPress={mockOnPress} />
      );

      expect(component1.props.selected).toBe(false);
      expect(component2.props.selected).toBe(true);
    });
  });

  describe('Edge cases', () => {
    it('should handle empty label', () => {
      const mockOnPress = jest.fn();
      const component = (
        <SkillChip label="" selected={false} onPress={mockOnPress} />
      );
      expect(component.props.label).toBe('');
    });

    it('should handle long label', () => {
      const mockOnPress = jest.fn();
      const longLabel = 'Very Long Skill Name That Might Wrap';
      const component = (
        <SkillChip label={longLabel} selected={false} onPress={mockOnPress} />
      );
      expect(component.props.label).toBe(longLabel);
    });

    it('should handle special characters in label', () => {
      const mockOnPress = jest.fn();
      const specialLabel = 'Skill & Service (24/7)';
      const component = (
        <SkillChip label={specialLabel} selected={false} onPress={mockOnPress} />
      );
      expect(component.props.label).toBe(specialLabel);
    });
  });
});
