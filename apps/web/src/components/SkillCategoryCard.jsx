
import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const SkillCategoryCard = ({ title, description, icon: Icon, challengeCount }) => {
  return (
    <Link to="/categories">
      <motion.div
        whileHover={{ y: -5 }}
        transition={{ duration: 0.2 }}
        className="h-full"
      >
        <Card className="bg-card card-shadow border-2 hover:border-secondary/50 h-full overflow-hidden group">
          <CardContent className="p-6 h-full flex flex-col">
            <div className="p-4 bg-secondary/10 text-secondary rounded-2xl w-fit mb-5 group-hover:scale-110 transition-transform duration-300">
              <Icon className="h-6 w-6" />
            </div>
            
            <h3 className="font-bold text-xl mb-3 text-foreground leading-snug">
              {title}
            </h3>
            
            <p className="text-muted-foreground text-sm leading-relaxed mb-6 flex-1">
              {description}
            </p>

            <div className="flex items-center justify-between pt-4 border-t border-border">
              <span className="text-sm font-extrabold text-foreground">
                {challengeCount} challenges
              </span>
              <div className="h-8 w-8 rounded-full bg-secondary/10 flex items-center justify-center group-hover:bg-secondary transition-colors duration-300">
                <ArrowRight className="h-4 w-4 text-secondary group-hover:text-secondary-foreground" />
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </Link>
  );
};

export default SkillCategoryCard;
